import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-8">Next.js API Routes Demo</h1>
      <div className="space-y-6">
        <div className="p-6 border rounded-lg">
          <h2 className="text-xl font-semibold mb-4">Available API Routes:</h2>
          <ul className="space-y-3">
            <li>
              <Link href="/api/posts" className="text-blue-500 hover:underline">
                GET Request - View Posts
              </Link>
              <p className="text-gray-600 text-sm">Fetches and displays first 5 posts</p>
            </li>
            <li>
              <Link href="/api/posts/1" className="text-blue-500 hover:underline">
                GET with Dynamic Route - View Single Post
              </Link>
              <p className="text-gray-600 text-sm">View details of a specific post (example: post 1)</p>
            </li>
            <li>
              <Link href="/api/create" className="text-blue-500 hover:underline">
                POST Request - Create New Post
              </Link>
              <p className="text-gray-600 text-sm">Create a new post</p>
            </li>
            <li>
              <Link href="/api/update/1" className="text-blue-500 hover:underline">
                PUT Request - Update Post
              </Link>
              <p className="text-gray-600 text-sm">Update an existing post (example: post 1)</p>
            </li>
            <li>
              <Link href="/api/delete/1" className="text-blue-500 hover:underline">
                DELETE Request - Delete Post
              </Link>
              <p className="text-gray-600 text-sm">Delete a post (example: post 1)</p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
