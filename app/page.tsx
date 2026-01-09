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

      {/* Top Row - Revenue and Order Time */}
      <div className="grid grid-cols-3 gap-5 mb-5">
        <div className="col-span-2 border border-gray-200 rounded-xl">
          <RevenueCard />
        </div>
        <div className="border border-gray-200 rounded-xl">
          <OrderTimeChart />
        </div>
      </div>

      {/* Stats Counter - Centered */}
      <div className="flex justify-center py-4 mb-5">
        <StatsCounter />
      </div>

      {/* Bottom Row - Rating, Most Ordered, Orders */}
      <div className="grid grid-cols-3 gap-5">
        <div className="border border-gray-200 rounded-xl">
          <RatingCard />
        </div>
        <div className="border border-gray-200 rounded-xl">
          <MostOrderedFood />
        </div>
        <div className="border border-gray-200 rounded-xl">
          <OrdersCard />
        </div>
      </div>
    </div>
  );
}
