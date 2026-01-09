import { RevenueCard } from "@/components/dashboard/RevenueCard";
import { OrderTimeChart } from "@/components/dashboard/OrderTimeChart";
import { RatingCard } from "@/components/dashboard/RatingCard";
import { MostOrderedFood } from "@/components/dashboard/MostOrderedFood";
import { OrdersCard } from "@/components/dashboard/OrdersCard";

export default function Dashboard() {
  return (
    <div className="">
      {/* Page Title */}
      <h1 className="">Dashboard</h1>

      {/* Top Row - Revenue and Order Time */}
      <div className="grid grid-cols-3 gap-6 mb-5 relative 
      left-6 divide-x-1 divide-gray-300 ">
        <div className="col-span-2 ">
          <RevenueCard />
        </div>
        <div>
          <OrderTimeChart />
        </div>
      </div>
      <hr color="white" />
      {/* Bottom Row - Rating, Most Ordered, Orders */}
      <div className="grid grid-cols-3 gap-8 relative left-6 top-8
    ">
        <div className="">
          <RatingCard />
        </div>
        <div className="border border-transparent">
          <MostOrderedFood />
        </div>
        <div className="">
          <OrdersCard />
        </div>
      </div>
    </div>
  );
}
