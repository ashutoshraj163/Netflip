import React, { useState } from 'react'

const VideoUpload = () => {
  const [file, setFile] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [uploadResult, setUploadResult] = useState(null)
  const [error, setError] = useState(null)

  const handleFileSelect = (event) => {
    const selectedFile = event.target.files[0]
    if (selectedFile) {
      if (selectedFile.type.startsWith('video/')) {
        setFile(selectedFile)
        setError(null)
      } else {
        setError('Please select a valid video file')
        setFile(null)
      }
    }
  }

  const handleUpload = async () => {
    if (!file) return

    setUploading(true)
    setError(null)

    try {
      const apiBase = process.env.REACT_APP_API_BASE_URL
      let formData = new FormData()
      formData.append('file', file)
      formData.append('resource_type', 'video')

      if (apiBase) {
        // Request signature from our backend
        const signRes = await fetch(`${apiBase.replace(/\/$/, '')}/upload/sign`)
        if (!signRes.ok) throw new Error('Signing request failed')
        const sign = await signRes.json()

        // Add signed parameters
        formData.append('api_key', sign.api_key)
        formData.append('timestamp', sign.timestamp)
        formData.append('signature', sign.signature)
      } else {
        // Unsigned preset fallback
        formData.append('upload_preset', process.env.REACT_APP_UPLOAD_PRESET || 'unsigned_preset')
      }

      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${process.env.REACT_APP_CLOUDINARY_CLOUD_NAME || 'da9i1o7xx'}/video/upload`,
        {
          method: 'POST',
          body: formData,
        }
      )

      if (!response.ok) {
        const text = await response.text()
        throw new Error(text || 'Upload failed')
      }

      const result = await response.json()
      setUploadResult(result)
      setFile(null)
      const input = document.querySelector('.file-input')
      if (input) input.value = ''
    } catch (err) {
      setError('Upload failed: ' + err.message)
      console.error('Upload failed:', err)
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="upload-container">
      <h2>Upload Video Content</h2>

      <div className="upload-form">
        <input type="file" accept="video/*" onChange={handleFileSelect} className="file-input" disabled={uploading} />

        {file && (
          <div className="file-info">
            <p><strong>Selected:</strong> {file.name}</p>
            <p><strong>Size:</strong> {(file.size / 1024 / 1024).toFixed(2)} MB</p>
          </div>
        )}

        <button onClick={handleUpload} disabled={!file || uploading} className="upload-btn">
          {uploading ? 'Uploading...' : 'Upload Video'}
        </button>
      </div>

      {error && (
        <div className="error-message">
          <p>{error}</p>
        </div>
      )}

      {uploadResult && (
        <div className="upload-result">
          <h3>Upload Successful!</h3>
          <p><strong>Public ID:</strong> {uploadResult.public_id}</p>
          <p><strong>URL:</strong> {uploadResult.secure_url}</p>
          <p><strong>Duration:</strong> {uploadResult.duration} seconds</p>
        </div>
      )}
    </div>
  )
}

export default VideoUpload
