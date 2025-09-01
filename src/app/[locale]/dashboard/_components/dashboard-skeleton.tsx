export function DashboardSkeleton() {
    return (
        <div className='container mx-auto p-6'>
            <div className='animate-pulse'>
                <div className='mb-4 h-8 w-1/4 rounded bg-gray-200' />
                <div className='mb-2 h-4 w-1/2 rounded bg-gray-200' />
                <div className='h-4 w-1/3 rounded bg-gray-200' />
            </div>
        </div>
    );
}
