import { useGetPostsQuery } from '../slices/apiSlice'

const PostListFromRTKQ = () => {
    const { data, isLoading, isError } = useGetPostsQuery()

    if (isLoading) return <h6>Loading fetch data...</h6>
    if (isError) return <h6>Error fetch data...</h6>

    return (
        <div>
            <ul>
                {data?.map((item) => (
                    <li key={item.id}>{item.title}</li>
                ))}
            </ul>
        </div>
    );
}

export default PostListFromRTKQ