import { Services } from "@/components/sections/Services";
import { FeaturedSolutions } from "@/components/sections/FeaturedSolutions";
import { WorkFlow } from "@/components/sections/WorkFlow";
import { TechStack } from "@/components/sections/TechStack";

export function ServicesPage() {
    return (
        <>
            <Services />
            <FeaturedSolutions />
            <WorkFlow />
            <TechStack />
        </>
    );
}
