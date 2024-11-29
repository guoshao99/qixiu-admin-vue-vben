import { withInstall } from '@/utils';
import basicUpload from './src/BasicUpload.vue';
import uploadImage from './src/components/ImageUpload.vue';
import uploadFile from './src/components/UploadFile.vue';
import globalUploader from './src/components/GlobalUploader.vue';

export const ImageUpload = withInstall(uploadImage);
export const BasicUpload = withInstall(basicUpload);
export const UploadFile = withInstall(uploadFile);
export const GlobalUploader = withInstall(globalUploader);
