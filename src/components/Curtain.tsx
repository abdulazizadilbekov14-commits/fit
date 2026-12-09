export default function Curtain() {
  return (
    <div className="pointer-events-none fixed inset-0 z-[90]" aria-hidden>
      <div id="curtain-a" className="absolute inset-0 hidden bg-bordo" />
      <div id="curtain-b" className="absolute inset-0 hidden bg-black">
        <div className="flex h-full items-center justify-center overflow-hidden">
          <span id="curtain-label" className="display block text-[14vw] md:text-[8vw] text-white" />
        </div>
      </div>
    </div>
  )
}
