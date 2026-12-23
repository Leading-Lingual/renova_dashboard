import OrderVerificationContent from "./OrderVerificationContent";

export default async function OrderVerificationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <OrderVerificationContent orderId={id} />;
}
