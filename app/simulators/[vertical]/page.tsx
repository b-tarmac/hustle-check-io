import { notFound } from "next/navigation";
import { getVertical } from "@/lib/content/models";
import type { VerticalSlug } from "@/lib/content/models";
import { buildMetadata } from "@/lib/seo/metadata";
import { SaaSSimulator } from "@/components/simulators/saas-simulator";
import { AgencySimulator } from "@/components/simulators/agency-simulator";
import { EcommerceSimulator } from "@/components/simulators/ecommerce-simulator";
import { InfoProductsSimulator } from "@/components/simulators/info-products-simulator";
import { NewsletterSimulator } from "@/components/simulators/newsletter-simulator";

interface ProSimulatorPageProps {
  params: Promise<{ vertical: string }>;
}

const SIMULATORS: Record<string, React.ComponentType<object>> = {
  saas: SaaSSimulator,
  agency: AgencySimulator,
  ecommerce: EcommerceSimulator,
  "info-products": InfoProductsSimulator,
  newsletter: NewsletterSimulator,
};

export async function generateMetadata({ params }: ProSimulatorPageProps) {
  const { vertical } = await params;
  const config = getVertical(vertical as VerticalSlug);
  if (!config) return {};
  return buildMetadata({
    title: config.simulatorTitle,
    description: config.simulatorMetaDescription,
    path: `/simulators/${vertical}`,
  });
}

export default async function ProSimulatorPage({ params }: ProSimulatorPageProps) {
  const { vertical } = await params;
  const config = getVertical(vertical as VerticalSlug);
  if (!config) notFound();

  const Simulator = SIMULATORS[vertical];
  if (!Simulator) notFound();

  return (
    <div className="py-8">
      <div className="mx-auto max-w-7xl px-4">
        <h1 className="text-2xl font-bold text-slate-900">{config.name} Pro Simulator</h1>
        <p className="mt-2 text-slate-600">{config.subtitle}</p>
      </div>
      <Simulator />
    </div>
  );
}
