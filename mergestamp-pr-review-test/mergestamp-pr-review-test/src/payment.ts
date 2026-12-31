// Intentionally unrelated to the auth.ts PR.
export async function chargeCustomer(amountInPaise: number) {
  if (amountInPaise <= 0) {
    throw new Error("Amount must be positive");
  }

  return { paymentId: "pay_test_123", amountInPaise };
}
