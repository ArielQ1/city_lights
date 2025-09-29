export function SuccessMessage ({ message }: { message: string }) {
  return (
    <div className='mb-4 p-3 bg-green-500/20 border border-green-500 rounded-lg'>
      <div className='flex items-center'>
        <span className='text-green-400 mr-2'>✅</span>
        <p className='text-green-200 text-sm'>{message}</p>
      </div>
    </div>
  )
}
