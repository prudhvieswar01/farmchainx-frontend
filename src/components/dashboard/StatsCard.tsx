interface Props {
  title: string
  value: string
}

export default function StatsCard({
  title,
  value
}: Props) {

  return (
    <div className="bg-white/5 border border-white/10 rounded-[30px] p-10">

      <p className="text-slate-400 mb-4 text-xl">
        {title}
      </p>

      <h2 className="text-6xl font-black">
        {value}
      </h2>

    </div>
  )
}