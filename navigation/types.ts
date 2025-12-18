import { SupportedLanguage } from '../config/onnx.config';

export type RootStackParamList = {
    Splash: undefined;
    Login: undefined;
    SignUp: undefined;
    ModelCheck: undefined;
    Home: undefined;
    Chat: { question?: string; language?: SupportedLanguage };
    DiseaseDetection: undefined;
    Weather: undefined;
};
