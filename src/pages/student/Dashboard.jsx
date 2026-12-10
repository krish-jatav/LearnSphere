import LearningChart from "../../components/dashboard/LearningChart";
import MyCourses from "../../components/dashboard/MyCourses";
import RecentActivity from "../../components/dashboard/RecentActivity";
import StatsCard from "../../components/dashboard/statsCard";
import WelcomeSection from "../../components/dashboard/WelcomeSection";

export default function Dashboard() {
  return (
    <div>
     
      <WelcomeSection></WelcomeSection>
      <StatsCard></StatsCard>
      <MyCourses></MyCourses>
      <LearningChart></LearningChart>
      <RecentActivity></RecentActivity>
    </div>
  );
}
