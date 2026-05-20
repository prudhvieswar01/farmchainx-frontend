interface Props {
  product: string
  quality: string
  status: string
}

export default function ProductCard({
  product,
  quality,
  status
}: Props) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-[30px] p-6 hover:bg-white/10 transition">

      <div className="flex justify-between items-start mb-8">

        <div>
          <p className="text-slate-400 mb-2">
            Product
          </p>

          <h2 className="text-2xl font-bold">
            {product}
          </h2>
        </div>

        <div className="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400">
          ✓
        </div>

      </div>

      <div className="space-y-4">

        <div className="flex justify-between">
          <span className="text-slate-400">
            AI Quality
          </span>

          <span className="text-cyan-400 font-bold">
            {quality}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-slate-400">
            Blockchain
          </span>

          <span className="text-green-400 font-bold">
            {status}
          </span>
        </div>

      </div>

    </div>
  )
}