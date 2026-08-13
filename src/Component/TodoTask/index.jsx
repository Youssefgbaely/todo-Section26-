

export default function TodoTask({taskName}) {
    return (
        <div className='w-full'>
            <div className="item flex justify-between items-center p-2.5 shadow">
                <h2 className=' text-lg font-semibold'>{taskName}</h2>
                <div className=' action flex items-center gap-3'>
                    <button className='bg-gray-600 text-white py-1 px-4 font-semibold rounded-md cursor-pointer'>Edit</button>
                    <button className='bg-[#dc3545] text-white py-1 px-4 font-semibold rounded-md cursor-pointer'>Delete</button>
                </div>
            </div>
        </div>
    )
}
