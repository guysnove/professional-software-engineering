Console.WriteLine("With a promise that is too large:");
PaymentMethod[] payments = [new CardPayment(), new GiftCardPayment()];
try
{
    foreach (PaymentMethod p in payments) p.Refund(10m);
}
catch (NotSupportedException e) { Console.WriteLine($"  stopped: {e.Message}"); }

Console.WriteLine("With two small promises:");
IPayment[] honest = [new Card(), new GiftCard()];
foreach (IPayment p in honest)
{
    if (p is IRefundable r) r.Refund(10m);
    else Console.WriteLine($"  {p.GetType().Name}: give a voucher");
}

abstract class PaymentMethod                        // promises: I can pay and refund
{
    public abstract void Pay(decimal amount);
    public abstract void Refund(decimal amount);
}
class CardPayment : PaymentMethod
{
    public override void Pay(decimal amount) => Console.WriteLine($"  card: paid {amount}");
    public override void Refund(decimal amount) => Console.WriteLine($"  card: refunded {amount}");
}
class GiftCardPayment : PaymentMethod               // cannot keep the second promise
{
    public override void Pay(decimal amount) => Console.WriteLine($"  gift card: paid {amount}");
    public override void Refund(decimal amount) => throw new NotSupportedException("A gift card can't be refunded.");
}

interface IPayment { void Pay(decimal amount); }
interface IRefundable { void Refund(decimal amount); }
class Card : IPayment, IRefundable
{
    public void Pay(decimal amount) => Console.WriteLine($"  Card: paid {amount}");
    public void Refund(decimal amount) => Console.WriteLine($"  Card: refunded {amount}");
}
class GiftCard : IPayment                           // promises only what it can do
{
    public void Pay(decimal amount) => Console.WriteLine($"  GiftCard: paid {amount}");
}
