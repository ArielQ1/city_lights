export function ErrorMessage ({ message }: { message: string }) {
  return (
    <div className='mb-4 p-3 bg-red-500/20 border border-red-500 rounded-lg'>
      <div className='flex items-center'>
        <span className='text-red-400 mr-2'>⚠️</span>
        <p className='text-red-200 text-sm'>{message}</p>
      </div>
    </div>
  )
}
