export default function Project({fruit,isFruit}) {
  const imageUrl = new URL('./ceshi.jpeg', import.meta.url).href
  return (
    <div
      className="fixed left-3 top-3 z-10 rounded-xl bg-white/90 p-3 text-[#111]"
    >
      <img  
        width={50}
        height={50}
        src={imageUrl}
        alt="Project"
      />
      <p>是水果吗?</p>
      <p>{isFruit ? '是' : '否'}</p>
      <p>水果名称:{fruit}</p>
    </div>
  )
}
