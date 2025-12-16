import Clients from "../components/Home/Clients";
import FieldExecutionGallery from "../components/Home/FieldExecutionGallery";
import HeroSection from "../components/Home/HeroSection";
import HowWeDeliver from "../components/Home/HowWeDeliver";
import ProjectSupport from "../components/Home/ProjectSupport";
import ResentProject from "../components/Home/ResentProject";
import SpotlightOperations from "../components/Home/SpotlightOperations";
import WatchOurStory from "../components/Home/WatchOurStory";
import AnimatedSection from "../components/common/AnimatedSection";

const Home = () => {
  return (
    <div>
      <AnimatedSection direction="up">
        <HeroSection />
      </AnimatedSection>

      <AnimatedSection direction="up">
        <WatchOurStory />
      </AnimatedSection>

      <AnimatedSection direction="down">
        <ProjectSupport />
      </AnimatedSection>

      <AnimatedSection direction="left">
        <SpotlightOperations />
      </AnimatedSection>
      <AnimatedSection direction="right">
        <Clients />
      </AnimatedSection>

      <AnimatedSection direction="up">
        <HowWeDeliver />
      </AnimatedSection>

      <AnimatedSection direction="down">
        <ResentProject />
      </AnimatedSection>

      <AnimatedSection direction="up">
        <FieldExecutionGallery />
      </AnimatedSection>
    </div>
  );
};

export default Home;
