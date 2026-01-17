import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import ReactQuill from 'react-quill-new'
import 'react-quill-new/dist/quill.snow.css'
import axios from 'axios'

export default function PostForm({ editingPost, setEditingPost, setPosts }) {
  const { register, handleSubmit, setValue, reset } = useForm()
  const [content, setContent] = useState('')
  const [tags, setTags] = useState([])
  const [tagInput, setTagInput] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (editingPost) {
      setValue('title', editingPost.title)
      setValue('excerpt', editingPost.excerpt)
      setValue('slug', editingPost.slug)
      setValue('category', editingPost.category)
      setContent(editingPost.content || '')
      setTags(editingPost.tags || [])
    } else {
      reset()
      setContent('')
      setTags([])
      setTagInput('')
    }
  }, [editingPost, setValue, reset])

  const onSubmit = async (data) => {
    const token = localStorage.getItem('inkwave_token')
    if (!token) {
      alert('Please login to create or edit posts')
      window.location.href = '/auth'
      return
    }

    // Prepare data
    data.content = content
    data.tags = tags

    // Create FormData for file upload + JSON data
    const formData = new FormData()
    formData.append('title', data.title)
    formData.append('excerpt', data.excerpt || '')
    formData.append('slug', data.slug || '')
    formData.append('category', data.category || '')
    formData.append('content', data.content)
    formData.append('tags', JSON.stringify(data.tags))

    // Append image only if a new file is selected
    if (data.image && data.image[0]) {
      formData.append('image', data.image[0])
    }

    setIsSubmitting(true)

    try {
      let res
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      }

      if (editingPost) {
        res = await axios.put(`/api/posts/${editingPost._id}`, formData, config)
      } else {
        res = await axios.post('/api/posts', formData, config)
      }

      // Update posts list in parent component
      setPosts(prev => 
        editingPost 
          ? prev.map(p => p._id === res.data._id ? res.data : p)
          : [res.data, ...prev]
      )

      setEditingPost(null)
      alert('Post saved successfully!')
    } catch (err) {
      console.error('Post save error:', err)
      alert('Error: ' + (err.response?.data?.error || err.message || 'Failed to save post'))
    } finally {
      setIsSubmitting(false)
    }
  }

  const addTag = (e) => {
    if ((e.key === 'Enter' || e.type === 'click') && tagInput.trim()) {
      e.preventDefault()
      setTags([...tags, tagInput.trim()])
      setTagInput('')
    }
  }

  return (
    <div style={{
      background: 'white', 
      padding: '40px', 
      borderRadius: '12px', 
      margin: '40px 0', 
      boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
    }}>
      <h2 style={{fontSize: '2.5rem', marginBottom: '30px'}}>
        {editingPost ? 'Edit Post' : 'Create New Post'}
      </h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <input 
          className="input-pretty" 
          placeholder="Title" 
          {...register('title', { required: true })} 
        />

        <input 
          className="input-pretty" 
          placeholder="Excerpt (short description)" 
          style={{marginTop: '20px'}} 
          {...register('excerpt')} 
        />

        <input 
          className="input-pretty" 
          placeholder="Slug (URL-friendly name - optional)" 
          style={{marginTop: '20px'}} 
          {...register('slug')} 
        />

        <input 
          className="input-pretty" 
          placeholder="Category" 
          style={{marginTop: '20px'}} 
          {...register('category')} 
        />

        {/* Tags */}
        <div style={{margin: '30px 0'}}>
          <div style={{display: 'flex', alignItems: 'center'}}>
            <input
              type="text"
              placeholder="Add tag and press Enter"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={addTag}
              className="input-pretty"
              style={{flex: 1}}
            />
            <button 
              type="button" 
              onClick={addTag} 
              className="btn-elegant" 
              style={{marginLeft: '10px', padding: '12px 20px'}}
            >
              Add
            </button>
          </div>

          <div style={{marginTop: '15px'}}>
            {tags.map((tag, i) => (
              <span 
                key={i} 
                style={{
                  background: '#2563EB', 
                  color: 'white', 
                  padding: '8px 16px', 
                  margin: '5px', 
                  borderRadius: '30px', 
                  display: 'inline-block'
                }}
              >
                {tag}
                <span 
                  onClick={() => setTags(tags.filter((_, idx) => idx !== i))}
                  style={{marginLeft: '10px', cursor: 'pointer', fontWeight: 'bold'}}
                >
                  ×
                </span>
              </span>
            ))}
          </div>
        </div>

        {/* Rich Text Editor */}
        <div style={{marginBottom: '40px'}}>
          <label style={{display: 'block', marginBottom: '10px', fontSize: '1.2rem'}}>Content</label>
          <ReactQuill 
            theme="snow" 
            value={content} 
            onChange={setContent} 
            style={{height: '400px'}}
          />
        </div>

        {/* Image Upload */}
        <div style={{marginBottom: '30px'}}>
          <label style={{display: 'block', marginBottom: '10px', fontSize: '1.2rem'}}>
            Featured Image
          </label>
          <input 
            type="file" 
            accept="image/*" 
            {...register('image')} 
            style={{fontSize: '1.1rem'}}
          />
          {editingPost && editingPost.image && (
            <div style={{marginTop: '10px'}}>
              <img 
                src={editingPost.image} 
                alt="Current" 
                style={{maxWidth: '200px', borderRadius: '8px'}}
              />
              <p style={{fontSize: '0.9rem', color: '#666'}}>Upload new image to replace</p>
            </div>
          )}
        </div>

        {/* Submit Button */}
        <button 
          type="submit" 
          className="btn-elegant" 
          style={{width: '100%', padding: '16px', fontSize: '1.4rem'}}
          disabled={isSubmitting}
        >
          {isSubmitting 
            ? (editingPost ? 'Updating...' : 'Publishing...') 
            : (editingPost ? 'Update Post' : 'Publish Post')
          }
        </button>
      </form>
    </div>
  )
}