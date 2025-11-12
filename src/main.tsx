import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { Provider } from 'react-redux'
import { store } from './store.ts'
// import Counter from './components/Counter.tsx'
// import PostList from './components/PostList.tsx'
import PostListFromRTKQ from './components/PostListFromRTKQ.tsx'
import LazyQueryComponent from './components/lazyQueryComponent.tsx'
import AddPost from './components/addPost.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>

      {/* <Counter /> */}
      <PostListFromRTKQ />
      <AddPost />
      <LazyQueryComponent />
    </Provider>
  </StrictMode>,
)
