using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.Logging.Abstractions;
using Microsoft.Extensions.Time.Testing;
using NSubstitute;
using TaskFlow.Models;
using TaskFlow.Services;

namespace TaskFlow.Tests.Unit;

// Book 2, chapter 17: the rules for accounts, without a database and without the slow hash.
public class AccountRulesTests
{
    private readonly FakeAccountStore _store = new();
    private readonly IPasswordHasher<User> _hasher = Substitute.For<IPasswordHasher<User>>();
    private readonly FakeTimeProvider _clock = new(new DateTimeOffset(2026, 11, 8, 9, 0, 0, TimeSpan.Zero));

    public AccountRulesTests()
    {
        _hasher.HashPassword(Arg.Any<User>(), Arg.Any<string>()).Returns("HASH");
        _hasher.VerifyHashedPassword(Arg.Any<User>(), "HASH", "right").Returns(PasswordVerificationResult.Success);
    }

    [Theory, Trait("Req", "NFR-SEC-1")]
    [InlineData(4, SignInCheck.Success)]
    [InlineData(5, SignInCheck.LockedOut)]
    public async Task AfterFiveWrongPasswords_EvenTheRightOneIsRefused(int wrong, SignInCheck expected)
    {
        await AnaWithWrongPasswordsAsync(wrong);
        Assert.Equal(expected, await SignInAsync("right"));
    }

    [Theory, Trait("Req", "NFR-SEC-1")]
    [InlineData(299, SignInCheck.LockedOut)]
    [InlineData(300, SignInCheck.Success)]
    public async Task TheLock_LastsForFiveMinutes(int seconds, SignInCheck expected)
    {
        await AnaWithWrongPasswordsAsync(5);
        _clock.Advance(TimeSpan.FromSeconds(seconds));
        Assert.Equal(expected, await SignInAsync("right"));
    }

    [Fact, Trait("Req", "NFR-SEC-1")]
    public async Task TheRightPassword_ClearsTheCounter()
    {
        await AnaWithWrongPasswordsAsync(4);
        await SignInAsync("right");
        for (int i = 0; i < 4; i++) await SignInAsync("wrong");
        Assert.Equal(SignInCheck.Success, await SignInAsync("right"));
    }

    // Book 2, chapter 19: found with tools/mutate.cs. An old hash is renewed when somebody signs in, and a good one stays.
    [Theory]
    [InlineData(PasswordVerificationResult.SuccessRehashNeeded, "NEW")]
    [InlineData(PasswordVerificationResult.Success, "HASH")]
    public async Task AnOldHash_IsRenewed(PasswordVerificationResult hash, string expected)
    {
        await RegisterAsync("ana@example.com");
        _hasher.VerifyHashedPassword(Arg.Any<User>(), "HASH", "right").Returns(hash);
        _hasher.HashPassword(Arg.Any<User>(), "right").Returns("NEW");
        Assert.Equal(SignInCheck.Success, await SignInAsync("right"));
        Assert.Equal(expected, _store.Users[0].PasswordHash);
    }

    [Fact]
    public async Task AnUnknownAddress_TakesAsLongAsAWrongPassword()
    {
        var (result, _) = await Accounts().CheckAsync("nobody@example.com", "right");
        Assert.Equal(SignInCheck.Failed, result);
        _hasher.Received(1).HashPassword(Arg.Any<User>(), "right");           // the slow step. Otherwise, the time would tell it
    }

    [Theory, Trait("Req", "FR-ACC-2")]
    [InlineData("ANA@example.com")]
    [InlineData("  ana@example.com ")]
    public async Task ATakenAddress_IsRefused(string email)
    {
        await RegisterAsync("ana@example.com");
        Assert.Null(await RegisterAsync(email));
        Assert.Single(_store.Users);
    }

    // The address looked free, and a moment later, the database refuses it (chapter 14).
    [Fact, Trait("Req", "FR-ACC-2")]
    public async Task IfSomebodyWasFaster_NothingIsHandedOver()
    {
        var store = new SomebodyWasFaster();
        Assert.Null(await new AccountService(store, _hasher, _clock, NullLogger<AccountService>.Instance).RegisterAsync(Input("ana@example.com")));
        Assert.Equal(0, store.AdoptedBy);
    }

    private sealed class SomebodyWasFaster : FakeAccountStore
    {
        public override Task<bool> AddAsync(User user) => Task.FromResult(false);
    }

    private AccountService Accounts() => new(_store, _hasher, _clock, NullLogger<AccountService>.Instance);
    private Task<User?> RegisterAsync(string email) => Accounts().RegisterAsync(Input(email));
    private async Task<SignInCheck> SignInAsync(string password) => (await Accounts().CheckAsync("ana@example.com", password)).Result;

    private static RegisterInput Input(string email) => new() { Email = email, DisplayName = "Ana", Password = "right", ConfirmPassword = "right" };

    private async Task AnaWithWrongPasswordsAsync(int wrong)
    {
        await RegisterAsync("ana@example.com");
        for (int i = 0; i < wrong; i++) await SignInAsync("wrong");
    }
}
