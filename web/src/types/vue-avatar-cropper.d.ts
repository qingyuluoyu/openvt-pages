declare module "vue-avatar-cropper" {
    import type Cropper from "cropperjs";
    import type { DefineComponent } from "vue";

    const AvatarCropper: DefineComponent<{
        modelValue?: boolean;
        uploadHandler?: (cropper: Cropper) => void | Promise<void>;
        cropperOptions?: Cropper.Options;
        outputOptions?: Cropper.GetCroppedCanvasOptions;
        outputMime?: string;
        outputQuality?: number;
        labels?: { submit: string; cancel: string };
        mimes?: string;
        "onUpdate:modelValue"?: (value: boolean) => void;
    }>;
    export default AvatarCropper;
}
