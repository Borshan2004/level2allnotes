import Stripe from "stripe";
import { prisma } from "../../lib/prisma";

export const handleCheckoutCompleted = async (session: Stripe.Checkout.Session) => {
  const rentalRequestId = session.metadata?.rentalRequestId;
  if (!rentalRequestId) return;

  const existing = await prisma.payment.findUnique({ where: { transactionId: session.id } });

  // already processed — no-op, exactly like the reference code
  if (existing?.status === "completed") return;

  await prisma.$transaction([
    prisma.payment.update({
      where: { transactionId: session.id },
      data: { status: "completed" },
    }),
    prisma.rentalRequest.update({
      where: { id: rentalRequestId },
      data: { status: "Active" as any },
    }),
  ]);
};

