import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { CheckoutFlow } from "@/components/checkout/checkout-flow";

export default async function CheckoutPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login?callbackUrl=/checkout");
  }

  return <CheckoutFlow userName={session.user.name ?? session.user.email ?? "cliente"} />;
}
