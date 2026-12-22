import LogisticsCoordinationContent from "./LogisticsCoordinationContent";

export default async function LogisticsCoordinationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <LogisticsCoordinationContent orderId={id} />;
}
