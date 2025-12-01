import React, { useState, useCallback } from 'react';
import ReactDOM from 'react-dom';
import Cropper from 'react-easy-crop';
import imageCompression from 'browser-image-compression';
import './ProfileImageUpload.css';
//Advanced image uploader with cropping, compression, and format conversion. Supports 
// multiple image types and provides circular crop interface.
const ProfileImageUpload = ({ onImageChange, initialImage = null }) => {
  const [imageSrc, setImageSrc] = useState(initialImage);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const [showCropper, setShowCropper] = useState(false);

  const onCropComplete = useCallback((croppedArea, croppedAreaPixels) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type - support all image formats including AVIF, WebP
    const supportedFormats = [
      'image/jpeg',
      'image/jpg',
      'image/png',
      'image/gif',
      'image/webp',
      'image/avif',
      'image/heic',
      'image/heif'
    ];

    if (!supportedFormats.includes(file.type) && !file.type.startsWith('image/')) {
      alert('Please select a valid image file (JPEG, PNG, GIF, WebP, AVIF, HEIC)');
      return;
    }

    // Validate file size (max 10MB before compression)
    if (file.size > 10 * 1024 * 1024) {
      alert('Image size should be less than 10MB');
      return;
    }

    try {
      // Compress image - make it smaller for better compatibility
      const options = {
        maxSizeMB: 0.5, // Reduced to 500KB
        maxWidthOrHeight: 400, // Reduced to 400px
        useWebWorker: true,
        fileType: 'image/jpeg', // Convert all formats to JPEG for compatibility
        initialQuality: 0.85
      };

      const compressedFile = await imageCompression(file, options);

      // Convert to base64
      const reader = new FileReader();
      reader.readAsDataURL(compressedFile);
      reader.onload = () => {
        setImageSrc(reader.result);
        setShowCropper(true);
      };
    } catch (error) {
      console.error('Error processing image:', error);
      alert('Failed to process image');
    }
  };

  const createImage = (url) =>
    new Promise((resolve, reject) => {
      const image = new Image();
      image.addEventListener('load', () => resolve(image));
      image.addEventListener('error', (error) => reject(error));
      image.src = url;
    });

  const getCroppedImg = async () => {
    try {
      const image = await createImage(imageSrc);
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');

      // Set canvas size to a fixed size for consistency (200x200 profile image)
      const size = 200;
      canvas.width = size;
      canvas.height = size;

      // Calculate scaling
      const scaleX = croppedAreaPixels.width / size;
      const scaleY = croppedAreaPixels.height / size;

      ctx.drawImage(
        image,
        croppedAreaPixels.x,
        croppedAreaPixels.y,
        croppedAreaPixels.width,
        croppedAreaPixels.height,
        0,
        0,
        size,
        size
      );

      return new Promise((resolve, reject) => {
        canvas.toBlob(
          (blob) => {
            if (!blob) {
              reject(new Error('Canvas is empty'));
              return;
            }
            const reader = new FileReader();
            reader.readAsDataURL(blob);
            reader.onloadend = () => {
              resolve(reader.result);
            };
            reader.onerror = () => {
              reject(new Error('Failed to read blob'));
            };
          },
          'image/jpeg',
          0.85 // Reduced quality to 85% for smaller file size
        );
      });
    } catch (error) {
      console.error('Error cropping image:', error);
      throw error;
    }
  };

  const handleApplyCrop = async () => {
    try {
      const croppedImage = await getCroppedImg();
      if (croppedImage) {
        setImageSrc(croppedImage);
        setShowCropper(false);
        onImageChange(croppedImage);
      }
    } catch (error) {
      console.error('Error applying crop:', error);
      alert('Failed to process image. Please try a different image or smaller file.');
      setShowCropper(false);
    }
  };

  const handleCancelCrop = () => {
    setImageSrc(initialImage);
    setShowCropper(false);
    setZoom(1);
    setCrop({ x: 0, y: 0 });
  };

  const handleRemoveImage = () => {
    setImageSrc(null);
    setShowCropper(false);
    onImageChange(null);
  };

  return (
    <div className="profile-image-upload">
      <div className="upload-container">
        {imageSrc && !showCropper ? (
          <div className="image-preview">
            <img src={imageSrc} alt="Profile" className="preview-image" />
            <div className="image-actions">
              <label className="change-image-btn">
                Change Photo
                <input
                  type="file"
                  accept="image/jpeg,image/jpg,image/png,image/gif,image/webp,image/avif,image/heic,image/heif,image/*"
                  onChange={handleFileChange}
                  style={{ display: 'none' }}
                />
              </label>
              <button
                type="button"
                onClick={handleRemoveImage}
                className="remove-image-btn"
              >
                Remove
              </button>
            </div>
          </div>
        ) : !showCropper ? (
          <div className="upload-placeholder">
            <label className="upload-label">
              <div className="upload-icon">📷</div>
              <span>Upload Profile Photo</span>
              <p style={{ fontSize: '11px', color: '#94a3b8', marginTop: '8px' }}>
                JPEG, PNG, GIF, WebP, AVIF
              </p>
              <input
                type="file"
                accept="image/jpeg,image/jpg,image/png,image/gif,image/webp,image/avif,image/heic,image/heif,image/*"
                onChange={handleFileChange}
                style={{ display: 'none' }}
              />
            </label>
          </div>
        ) : null}
      </div>

      {showCropper && ReactDOM.createPortal(
        <div className="cropper-modal">
          <div className="cropper-content">
            <h3>Crop Your Photo</h3>
            <div className="cropper-container">
              <Cropper
                image={imageSrc}
                crop={crop}
                zoom={zoom}
                aspect={1}
                cropShape="round"
                showGrid={false}
                onCropChange={setCrop}
                onCropComplete={onCropComplete}
                onZoomChange={setZoom}
              />
            </div>
            <div className="zoom-control">
              <label>Zoom:</label>
              <input
                type="range"
                min={1}
                max={3}
                step={0.1}
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="zoom-slider"
              />
            </div>
            <div className="cropper-actions">
              <button
                type="button"
                onClick={handleCancelCrop}
                className="cancel-crop-btn"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleApplyCrop}
                className="apply-crop-btn"
              >
                Apply
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};

export default ProfileImageUpload;
