import { RevenueCard } from "@/components/dashboard/RevenueCard";
import { OrderTimeChart } from "@/components/dashboard/OrderTimeChart";
import { RatingCard } from "@/components/dashboard/RatingCard";
import { MostOrderedFood } from "@/components/dashboard/MostOrderedFood";
import { OrdersCard } from "@/components/dashboard/OrdersCard";
import { StatsCounter } from "@/components/dashboard/StatsCounter";

export default function Dashboard() {
  return (
    <div>
      {/* Page Title */}
      <h1 className="text-2xl font-bold text-text-primary mb-6">Dashboard</h1>

      {/* Dashboard Grid */}
      <div className="grid grid-cols-3 gap-5">
        {/* Row 1 */}
        <RevenueCard />
        <OrderTimeChart />

        {/* Stats Counter - Centered between rows */}
        <div className="col-span-3 flex justify-center py-2">
          <StatsCounter />
        </div>

        {/* Row 2 */}
        <RatingCard />
        <MostOrderedFood />
        <OrdersCard />
      </div>
    </div>
  );
}
