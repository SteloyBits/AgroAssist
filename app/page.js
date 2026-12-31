import AgroAssistShell from "./components/AgroAssistShell";
import IndiaMapVisual from "./components/IndiaMapVisual";
import StoryThresholdSection from "./components/StoryThresholdSection";
import DiscoverySection from "./components/DiscoverySection";
import AgroFooter from "./components/AgroFooter";

export default function HomePage() {
  return (
    <>
      <AgroAssistShell mapSlot={<IndiaMapVisual />} />
      <StoryThresholdSection />
      <DiscoverySection />
      <AgroFooter />
    </>
  );
}
