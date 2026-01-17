import { useParams, Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import axios from 'axios'
import { 
  FaArrowLeft, 
  FaTwitter, 
  FaFacebook, 
  FaLinkedin, 
  FaClock,
  FaChevronLeft,
  FaChevronRight 
} from 'react-icons/fa'

export default function Post() {
  const { slug } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    setLoading(true)
    setError(null)
    axios.get(`/api/posts/${slug}`)
      .then(res => {
        setPost(res.data)
        setLoading(false)
      })
      .catch(err => {
        setError('Failed to load post. Please try again later.')
        setLoading(false)
        console.error(err)
      })
  }, [slug])

  // Handle multiple images (fallback to single image)
  const images = post?.images || (post?.image ? [post.image] : [])
  const hasMultipleImages = images.length > 1

  const handlePrevImage = () => {
    setCurrentImageIndex(prev => (prev > 0 ? prev - 1 : images.length - 1))
  }

  const handleNextImage = () => {
    setCurrentImageIndex(prev => (prev < images.length - 1 ? prev + 1 : 0))
  }

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#f9f9f9'
      }}>
        <div style={{fontSize: '2rem', color: '#666'}}>Loading article...</div>
      </div>
    )
  }

  if (error || !post) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px',
        textAlign: 'center'
      }}>
        <h2 style={{fontSize: '2.5rem', color: '#dc2626', marginBottom: '20px'}}>Oops!</h2>
        <p style={{fontSize: '1.3rem', color: '#666', marginBottom: '30px'}}>
          {error || 'Post not found'}
        </p>
        <Link to="/" className="btn-elegant" style={{padding: '14px 32px'}}>
          Back to Home
        </Link>
      </div>
    )
  }

  const readTime = Math.ceil(post.content.split(' ').length / 200)

  return (
    <div className="post-page" style={{
      background: '#f9f9f9',
      minHeight: '100vh',
      padding: '40px 20px'
    }}>
      <article style={{
        maxWidth: '900px',
        margin: '0 auto',
        background: 'white',
        borderRadius: '16px',
        boxShadow: '0 10px 40px rgba(0,0,0,0.08)',
        overflow: 'hidden'
      }}>
        {/* Featured Image / Carousel */}
        {images.length > 0 && (
          <div style={{
            position: 'relative',
            width: '100%',
            maxHeight: '500px',
            overflow: 'hidden',
            borderBottom: '8px solid #2E7D32'
          }}>
            <img 
              src={images[currentImageIndex]} 
              alt={`${post.title} - Image ${currentImageIndex + 1}`}
              style={{
                width: '100%',
                height: 'auto',
                maxHeight: '500px',
                objectFit: 'contain', // Fits without cropping
                display: 'block',
                transition: 'transform 0.3s ease'
              }}
            />

            {/* Navigation Arrows (only if multiple images) */}
            {hasMultipleImages && (
              <>
                <button
                  onClick={handlePrevImage}
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '20px',
                    transform: 'translateY(-50%)',
                    background: 'rgba(0,0,0,0.5)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '50%',
                    width: '50px',
                    height: '50px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    fontSize: '1.8rem',
                    transition: 'background 0.3s'
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,0,0,0.7)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(0,0,0,0.5)'}
                >
                  <FaChevronLeft />
                </button>

                <button
                  onClick={handleNextImage}
                  style={{
                    position: 'absolute',
                    top: '50%',
                    right: '20px',
                    transform: 'translateY(-50%)',
                    background: 'rgba(0,0,0,0.5)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '50%',
                    width: '50px',
                    height: '50px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    fontSize: '1.8rem',
                    transition: 'background 0.3s'
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,0,0,0.7)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(0,0,0,0.5)'}
                >
                  <FaChevronRight />
                </button>
              </>
            )}
          </div>
        )}

        {/* Content */}
        <div style={{
          padding: '60px 40px',
          overflow: 'hidden',
          wordWrap: 'break-word'
        }}>
          {/* Title */}
          <h1 style={{
            fontSize: '3.8rem',
            fontFamily: "'Playfair Display', serif",
            color: '#1A1A1A',
            lineHeight: '1.1',
            marginBottom: '24px'
          }}>
            {post.title}
          </h1>

          {/* Meta */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '24px',
            alignItems: 'center',
            marginBottom: '48px',
            fontSize: '1.1rem',
            color: '#555'
          }}>
            <span>
              By <strong style={{color: '#2E7D32'}}>{post.author?.username || 'Anonymous'}</strong>
            </span>
            <span>•</span>
            <span>
              <FaClock style={{marginRight: '8px'}} />
              {readTime} min read
            </span>
            <span>•</span>
            <span>{new Date(post.date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}</span>
          </div>

          {/* Content */}
          <div 
            className="post-content"
            style={{
              fontSize: '1.35rem',
              lineHeight: '1.9',
              color: '#333',
              overflow: 'hidden',
              wordWrap: 'break-word'
            }}
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Share Buttons */}
          <div style={{
            marginTop: '60px',
            paddingTop: '40px',
            borderTop: '1px solid #eee',
            display: 'flex',
            alignItems: 'center',
            gap: '16px'
          }}>
            <span style={{fontSize: '1.1rem', color: '#666'}}>Share this post:</span>
            <a 
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${window.location.href}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{color: '#1DA1F2', fontSize: '1.6rem'}}
            >
              <FaTwitter />
            </a>
            <a 
              href={`https://www.facebook.com/sharer/sharer.php?u=${window.location.href}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{color: '#1877F2', fontSize: '1.6rem'}}
            >
              <FaFacebook />
            </a>
            <a 
              href={`https://www.linkedin.com/shareArticle?mini=true&url=${window.location.href}&title=${encodeURIComponent(post.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{color: '#0A66C2', fontSize: '1.6rem'}}
            >
              <FaLinkedin />
            </a>
          </div>

          {/* Back Button */}
          <div style={{marginTop: '60px', textAlign: 'center'}}>
            <Link to="/" className="btn-elegant" style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              padding: '16px 32px',
              fontSize: '1.2rem'
            }}>
              <FaArrowLeft /> Back to Home
            </Link>
          </div>
        </div>
      </article>
    </div>
  )
}



// import { useParams, Link } from 'react-router-dom'
// import { useEffect, useState } from 'react'
// import axios from 'axios'
// import { 
//   FaArrowLeft, 
//   FaTwitter, 
//   FaFacebook, 
//   FaLinkedin, 
//   FaClock 
// } from 'react-icons/fa'

// export default function Post() {
//   const { slug } = useParams()
//   const [post, setPost] = useState(null)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState(null)

//   useEffect(() => {
//     setLoading(true)
//     setError(null)
//     axios.get(`/api/posts/${slug}`)
//       .then(res => {
//         setPost(res.data)
//         setLoading(false)
//       })
//       .catch(err => {
//         setError('Failed to load post. Please try again later.')
//         setLoading(false)
//         console.error(err)
//       })
//   }, [slug])

//   if (loading) {
//     return (
//       <div style={{
//         minHeight: '100vh',
//         display: 'flex',
//         alignItems: 'center',
//         justifyContent: 'center',
//         background: '#f9f9f9'
//       }}>
//         <div style={{fontSize: '2rem', color: '#666'}}>Loading article...</div>
//       </div>
//     )
//   }

//   if (error || !post) {
//     return (
//       <div style={{
//         minHeight: '100vh',
//         display: 'flex',
//         flexDirection: 'column',
//         alignItems: 'center',
//         justifyContent: 'center',
//         padding: '40px',
//         textAlign: 'center'
//       }}>
//         <h2 style={{fontSize: '2.5rem', color: '#dc2626', marginBottom: '20px'}}>Oops!</h2>
//         <p style={{fontSize: '1.3rem', color: '#666', marginBottom: '30px'}}>
//           {error || 'Post not found'}
//         </p>
//         <Link to="/" className="btn-elegant" style={{padding: '14px 32px'}}>
//           Back to Home
//         </Link>
//       </div>
//     )
//   }

//   // Estimate read time (based on word count)
//   const readTime = Math.ceil(post.content.split(' ').length / 200)

//   return (
//     <div className="post-page" style={{
//       background: '#f9f9f9',
//       minHeight: '100vh',
//       padding: '40px 20px'
//     }}>
//       <article style={{
//         maxWidth: '900px',
//         margin: '0 auto',
//         background: 'white',
//         borderRadius: '16px',
//         boxShadow: '0 10px 40px rgba(0,0,0,0.08)',
//         overflow: 'hidden'
//       }}>
//         {/* Featured Image */}
//         {post.image && (
//           <img 
//             src={post.image} 
//             alt={post.title} 
//             style={{
//               width: '100%',
//               height: '500px',
//               objectFit: 'cover',
//               borderBottom: '8px solid #2E7D32'
//             }}
//           />
//         )}

//         {/* Content */}
//         <div style={{padding: '60px 40px'}}>
//           {/* Title */}
//           <h1 style={{
//             fontSize: '3.8rem',
//             fontFamily: "'Playfair Display', serif",
//             color: '#1A1A1A',
//             lineHeight: '1.1',
//             marginBottom: '24px'
//           }}>
//             {post.title}
//           </h1>

//           {/* Meta */}
//           <div style={{
//             display: 'flex',
//             flexWrap: 'wrap',
//             gap: '24px',
//             alignItems: 'center',
//             marginBottom: '48px',
//             fontSize: '1.1rem',
//             color: '#555'
//           }}>
//             <span>
//               By <strong style={{color: '#2E7D32'}}>{post.author?.username || 'Anonymous'}</strong>
//             </span>
//             <span>•</span>
//             <span>
//               <FaClock style={{marginRight: '8px'}} />
//               {readTime} min read
//             </span>
//             <span>•</span>
//             <span>{new Date(post.date).toLocaleDateString('en-US', {
//               year: 'numeric',
//               month: 'long',
//               day: 'numeric'
//             })}</span>
//           </div>

//           {/* Content */}
//           <div 
//             className="post-content"
//             style={{
//               fontSize: '1.35rem',
//               lineHeight: '1.9',
//               color: '#333'
//             }}
//             dangerouslySetInnerHTML={{ __html: post.content }}
//           />

//           {/* Share Buttons */}
//           <div style={{
//             marginTop: '60px',
//             paddingTop: '40px',
//             borderTop: '1px solid #eee',
//             display: 'flex',
//             alignItems: 'center',
//             gap: '16px'
//           }}>
//             <span style={{fontSize: '1.1rem', color: '#666'}}>Share this post:</span>
//             <a 
//               href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${window.location.href}`}
//               target="_blank"
//               rel="noopener noreferrer"
//               style={{color: '#1DA1F2', fontSize: '1.6rem'}}
//             >
//               <FaTwitter />
//             </a>
//             <a 
//               href={`https://www.facebook.com/sharer/sharer.php?u=${window.location.href}`}
//               target="_blank"
//               rel="noopener noreferrer"
//               style={{color: '#1877F2', fontSize: '1.6rem'}}
//             >
//               <FaFacebook />
//             </a>
//             <a 
//               href={`https://www.linkedin.com/shareArticle?mini=true&url=${window.location.href}&title=${encodeURIComponent(post.title)}`}
//               target="_blank"
//               rel="noopener noreferrer"
//               style={{color: '#0A66C2', fontSize: '1.6rem'}}
//             >
//               <FaLinkedin />
//             </a>
//           </div>

//           {/* Back Button */}
//           <div style={{marginTop: '60px', textAlign: 'center'}}>
//             <Link to="/" className="btn-elegant" style={{
//               display: 'inline-flex',
//               alignItems: 'center',
//               gap: '12px',
//               padding: '16px 32px',
//               fontSize: '1.2rem'
//             }}>
//               <FaArrowLeft /> Back to Home
//             </Link>
//           </div>
//         </div>
//       </article>
//     </div>
//   )
// }