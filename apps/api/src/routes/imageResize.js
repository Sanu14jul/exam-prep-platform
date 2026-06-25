import express from 'express';
import multer from 'multer';
import sharp from 'sharp';
import logger from '../utils/logger.js';

const router = express.Router();

// Configure multer with increased limits for 3000+ KB files
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 40 * 1024 * 1024, // 50 MB limit
  },
});

router.post('/', upload.single('file'), async (req, res) => {
  const { exam, documentType } = req.body;

  logger.info('=== IMAGE RESIZE REQUEST STARTED ===');
  logger.info(`Request body: exam=${exam}, documentType=${documentType}`);

  // ===== STEP 1: Validate file existence =====
  logger.info('STEP 1: Validating file existence...');
  logger.info(`req.file exists: ${req.file ? 'YES' : 'NO'}`);

  if (!req.file) {
    logger.error('ERROR: No file received in request');
    return res.status(400).json({ success: false, error: 'File is required' });
  }

  logger.info(`File received: originalname=${req.file.originalname}`);
  logger.info(`File mimetype: ${req.file.mimetype}`);
  logger.info(`File size from multer: ${req.file.size} bytes`);
  logger.info(`Buffer exists: ${req.file.buffer ? 'YES' : 'NO'}`);
  logger.info(`Buffer length: ${req.file.buffer ? req.file.buffer.length : 'N/A'} bytes`);
  logger.info(`Buffer is Buffer instance: ${Buffer.isBuffer(req.file.buffer)}`);

  // ===== STEP 2: Validate required fields =====
  logger.info('STEP 2: Validating required fields...');
  if (!exam || !documentType) {
    logger.error('ERROR: Missing required fields');
    logger.error(`exam=${exam}, documentType=${documentType}`);
    return res.status(400).json({ success: false, error: 'exam and documentType are required' });
  }

  // ===== STEP 3: Extract file metadata =====
  logger.info('STEP 3: Extracting file metadata...');
  const originalBuffer = req.file.buffer;
  const originalSizeBytes = req.file.size;
  const originalSizeKB = originalSizeBytes / 1024;
  const mimeType = req.file.mimetype;
  const originalFilename = req.file.originalname;

  logger.info(`Original file size: ${originalSizeBytes} bytes (${originalSizeKB.toFixed(2)} KB)`);
  logger.info(`MIME type: ${mimeType}`);
  logger.info(`Original filename: ${originalFilename}`);

  // ===== STEP 4: Handle PDF passthrough =====
  if (mimeType === 'application/pdf') {
    logger.info('STEP 4: PDF detected - passthrough without Sharp processing');
    try {
      logger.info('Encoding PDF to base64...');
      const base64 = originalBuffer.toString('base64');
      logger.info(`PDF base64 encoding successful, length: ${base64.length}`);

      if (!base64 || base64.length === 0) {
        logger.error('ERROR: PDF base64 is empty after encoding');
        return res.status(400).json({ success: false, error: 'PDF base64 encoding produced empty string' });
      }

      logger.info('=== PDF PROCESSING COMPLETED SUCCESSFULLY ===');
      return res.json({
        success: true,

        originalSize: parseFloat(originalSizeKB.toFixed(2)),
        convertedSize: parseFloat(originalSizeKB.toFixed(2)),

        originalDimensions: null,
        convertedDimensions: null,

        processedFile: base64,

        format: "PDF",

        validationStatus: "success",

        message: "PDF processed successfully"
      });
    } catch (error) {
      logger.error('ERROR: PDF base64 conversion failed');
      logger.error(`Error message: ${error.message}`);
      logger.error(`Error code: ${error.code}`);
      logger.error(`Error stack: ${error.stack}`);
      throw new Error(`PDF processing failed: ${error.message}`);
    }
  }

  // ===== STEP 5: Validate image type =====
  logger.info('STEP 5: Validating image type...');
  const allowedImageTypes = ['image/jpeg', 'image/png', 'image/jpg'];
  if (!allowedImageTypes.includes(mimeType)) {
    logger.error(`ERROR: Invalid MIME type: ${mimeType}`);
    logger.error(`Allowed types: ${allowedImageTypes.join(', ')}`);
    return res.status(400).json({ success: false, error: 'Invalid file type. Only JPEG and PNG are supported.' });
  }

  // ===== STEP 6: Get exam configuration =====
  logger.info('STEP 6: Loading exam configuration...');
  const examConfigs = {
    UPSC: { width: 350, height: 350 },
    BPSC: { width: 350, height: 350 },
    SSC: { width: 350, height: 350 },
    Railway: { width: 350, height: 350 },
    'Bihar Police': { width: 350, height: 350 },
  };

  if (!examConfigs[exam]) {
    logger.error(`ERROR: Invalid exam: ${exam}`);
    logger.error(`Available exams: ${Object.keys(examConfigs).join(', ')}`);
    return res.status(400).json({ success: false, error: `Invalid exam. Available: ${Object.keys(examConfigs).join(', ')}` });
  }

  const examConfig = examConfigs[exam];
  logger.info(`Exam config loaded: ${exam} - ${examConfig.width}x${examConfig.height}px`);

  // ===== STEP 7: Read original image metadata =====
  logger.info('STEP 7: Reading original image metadata...');
  let originalMetadata;
  try {
    logger.info('Calling sharp(buffer).metadata()...');
    originalMetadata = await sharp(originalBuffer).metadata();
    logger.info('Metadata retrieved successfully');
    logger.info(`Original dimensions: ${originalMetadata.width}x${originalMetadata.height}px`);
    logger.info(`Original format: ${originalMetadata.format}`);
    logger.info(`Original space: ${originalMetadata.space}`);
    logger.info(`Original hasAlpha: ${originalMetadata.hasAlpha}`);
  } catch (error) {
    logger.error('ERROR: Failed to read original image metadata');
    logger.error(`Error message: ${error.message}`);
    logger.error(`Error code: ${error.code}`);
    logger.error(`Error stack: ${error.stack}`);
    throw new Error(`Cannot read image metadata: ${error.message}`);
  }

  const originalDimensions = `${originalMetadata.width}x${originalMetadata.height}`;

  // ===== STEP 8: Resize image =====
  logger.info('STEP 8: Resizing image...');
  logger.info(`Target dimensions: ${examConfig.width}x${examConfig.height}px`);
  logger.info('Calling sharp(buffer).resize()...');

  let resizedBuffer;
  try {
    resizedBuffer = await sharp(originalBuffer)
      .resize(examConfig.width, examConfig.height, {
        fit: 'cover',
        position: 'center',
      })
      .toBuffer();

    logger.info('Resize operation completed');
    logger.info(`Resized buffer size: ${resizedBuffer.length} bytes`);
    logger.info(`Resized buffer is Buffer instance: ${Buffer.isBuffer(resizedBuffer)}`);
  } catch (error) {
    logger.error('ERROR: Sharp resize operation failed');
    logger.error(`Error message: ${error.message}`);
    logger.error(`Error code: ${error.code}`);
    logger.error(`Error stack: ${error.stack}`);
    throw new Error(`Image resize failed: ${error.message}`);
  }

  // ===== STEP 9: Validate resized buffer =====
  logger.info('STEP 9: Validating resized buffer...');
  if (!resizedBuffer) {
    logger.error('ERROR: Resized buffer is null or undefined');
    throw new Error('Buffer is empty after processing');
  }

  if (resizedBuffer.length === 0) {
    logger.error('ERROR: Resized buffer has zero length');
    throw new Error('Buffer is empty after processing');
  }

  logger.info(`Resized buffer validated: ${resizedBuffer.length} bytes`);

  // ===== STEP 10: Compress to JPEG =====
logger.info('STEP 10: Compressing to JPEG...');

let compressedBuffer;
let quality = 95;
let compressedSizeKB = 0;

try {

  for (let q = 95; q >= 60; q -= 5) {

    const tempBuffer = await sharp(resizedBuffer)
      .jpeg({
        quality: q,
        progressive: true
      })
      .toBuffer();

    const tempSizeKB = tempBuffer.length / 1024;

    logger.info(
      `Testing quality ${q} => ${tempSizeKB.toFixed(2)} KB`
    );

    if (tempSizeKB >= 20 && tempSizeKB <= 100) {
      compressedBuffer = tempBuffer;
      compressedSizeKB = tempSizeKB;
      quality = q;
      break;
    }

    compressedBuffer = tempBuffer;
    compressedSizeKB = tempSizeKB;
    quality = q;
  }

  logger.info(
    `Final quality: ${quality}, Final size: ${compressedSizeKB.toFixed(2)} KB`
  );

} catch (error) {
  logger.error('ERROR: JPEG compression failed');
  logger.error(error);
  throw new Error(`Image compression failed: ${error.message}`);
}

  // ===== STEP 11: Validate compressed buffer =====
  logger.info('STEP 11: Validating compressed buffer...');
  if (!compressedBuffer) {
    logger.error('ERROR: Compressed buffer is null or undefined');
    throw new Error('Buffer is empty after processing');
  }

  if (compressedBuffer.length === 0) {
    logger.error('ERROR: Compressed buffer has zero length');
    throw new Error('Buffer is empty after processing');
  }

  const compressedSizeBytes = compressedBuffer.length;
  // const compressedSizeKB = compressedSizeBytes / 1024;
  logger.info(`Compressed buffer validated: ${compressedSizeBytes} bytes (${compressedSizeKB.toFixed(2)} KB)`);

  // ===== STEP 12: Read compressed image metadata =====
  logger.info('STEP 12: Reading compressed image metadata...');
  let compressedMetadata;
  try {
    logger.info('Calling sharp(compressedBuffer).metadata()...');
    compressedMetadata = await sharp(compressedBuffer).metadata();
    logger.info('Compressed metadata retrieved successfully');
    logger.info(`Compressed dimensions: ${compressedMetadata.width}x${compressedMetadata.height}px`);
    logger.info(`Compressed format: ${compressedMetadata.format}`);
  } catch (error) {
    logger.error('ERROR: Failed to read compressed image metadata');
    logger.error(`Error message: ${error.message}`);
    logger.error(`Error code: ${error.code}`);
    logger.error(`Error stack: ${error.stack}`);
    throw new Error(`Cannot read image metadata: ${error.message}`);
  }

  const compressedDimensions = `${compressedMetadata.width}x${compressedMetadata.height}`;

  // ===== STEP 13: Encode to base64 =====
  logger.info('STEP 13: Encoding to base64...');
  let base64Data;
  try {
    logger.info('Calling compressedBuffer.toString("base64")...');
    base64Data = compressedBuffer.toString('base64');
    logger.info(`Base64 encoding successful, length: ${base64Data.length}`);
  } catch (error) {
    logger.error('ERROR: Base64 encoding failed');
    logger.error(`Error message: ${error.message}`);
    logger.error(`Error code: ${error.code}`);
    logger.error(`Error stack: ${error.stack}`);
    throw new Error(`Base64 encoding failed: ${error.message}`);
  }

  if (!base64Data || base64Data.length === 0) {
    logger.error('ERROR: Base64 is empty after encoding');
    throw new Error('Buffer is empty after processing');
  }

  logger.info('=== IMAGE RESIZE COMPLETED SUCCESSFULLY ===');

  res.json({
  success: true,

  originalSize: parseFloat(originalSizeKB.toFixed(2)),
  convertedSize: parseFloat(compressedSizeKB.toFixed(2)),

  originalDimensions: {
    width: originalMetadata.width,
    height: originalMetadata.height
  },

  convertedDimensions: {
    width: compressedMetadata.width,
    height: compressedMetadata.height
  },

  processedFile: base64Data,

  format: "JPEG",
  quality: quality,

  validationStatus: "success",

  message: "File processed successfully"
});
});

export default router;