import React, { useEffect, useState } from "react";
import { getTopCategory } from "../../services/dashboardService";

function TopCategoryCard(){

  const [category,setCategory] = useState(null);

  useEffect(()=>{
    loadData();
  },[]);

  const loadData = async()=>{
    const data = await getTopCategory();

    if(data && data.length > 0){
      setCategory(data[0]);
    }
  }

  return(
    <div className="bg-white p-6 rounded-xl shadow">

      <h3 className="font-semibold mb-4">
        Danh mục chi tiêu nhiều nhất
      </h3>

      {category ? (
        <div>

          <p className="text-lg font-bold text-red-500">
            {category.category}
          </p>

          <p className="text-gray-600">
            {category.total.toLocaleString()} VNĐ
          </p>

        </div>
      ):(
        <p>Chưa có dữ liệu</p>
      )}

    </div>
  )
}

export default TopCategoryCard;