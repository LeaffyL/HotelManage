import HotelDetail from "./HotelDetail";

function HotelCard({ item }) {
  return (
    <div className="flex m-2 p-3 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      {/* 图片区域 */}
      <div className="w-32 h-40 shrink-0">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover rounded-lg"
        />
      </div>

      {/* 文字内容 */}
      <div className="flex flex-col justify-between ml-4 grow">
        {/* 标题与星级 */}
        <div>
          <div className="flex items-center">
            <h2 className="text-lg font-bold text-gray-800 line-clamp-1">
              {item.name}
            </h2>
            <span className="ml-2 text-yellow-500 text-sm">
              {"★".repeat(item.star)}
            </span>
          </div>

          {/* 评分与统计 */}
          <div className="flex items-center text-xs mt-1 space-x-2">
            <span className="bg-blue-600 text-white px-1.5 py-0.5 rounded-br-lg rounded-tl-sm font-bold">
              {item.score}分
            </span>
            <span className="text-blue-600 font-semibold">{item.rating}</span>
            <span className="text-gray-400">{item.commentCount}条点评</span>
            <span className="text-gray-400">{item.collectCount}人收藏</span>
          </div>

          {/* 位置 */}
          <p className="text-gray-500 text-xs mt-1 mb-0 p-0 text-left w-full">{item.location}</p>

          {/* 标签 */}
          <div className="flex flex-wrap gap-1 mt-2">
            {item.tags?.map((tag, index) => (
              <span
                key={index}
                className="text-[10px] bg-blue-50 text-blue-500 px-1.5 py-0.5 rounded border border-blue-100"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* 价格与优惠 */}
        <div className="flex items-end justify-between mt-2">
          <div className="text-xs text-orange-500 font-medium bg-orange-50 px-2 py-0.5 rounded-full">
            {item.discount}
          </div>
          <div className="text-right">
            <span className="text-gray-400 text-xs">起</span>
            <span className="text-2xl font-bold text-red-600 ml-1">
              ¥{item.price}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HotelCard;
