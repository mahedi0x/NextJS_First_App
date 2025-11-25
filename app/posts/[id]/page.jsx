import getPostComments from "@/lib/getPostComment";
import SinglePost from "@/lib/singlePost";

export async function generateMetadata({params}) {
    const { id } = await params;
    const post = await SinglePost(id);
    return {
        title: post.title,
        description: post.body,
    }
  }


const PostDetails = async ({ params }) => {
  const { id } = await params;
//   const post = await SinglePost(id);
//   const comments = await getPostComments();

    const postPromise = SinglePost(id);
    const commentsPromise = getPostComments(id);
    console.log(commentsPromise)

    const [post, comments] = await Promise.all([postPromise, commentsPromise])

    console.log(comments)


  return (
    <div className="mt-5">
      <h2>This is Post Details.. ID: ({id})</h2>
      <h3 className="font-bold mt-5">{post.title}</h3>
      <p>{post.body}</p>
      <hr />

      <div className="mt-10">
        <h2>Comments : </h2>

        <ul>
            {
                comments.map(comment => 
                <li key={comment.id} className="mb-3"> 
                {comment.email}
                <br />
                {comment.body}
                
                </li>)
            }
        </ul>
      </div>
    </div>
  );
};

export default PostDetails;
