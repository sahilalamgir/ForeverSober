// import * as FileSystem from 'expo-file-system';
// import { createClient } from '@supabase/supabase-js';

// const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
// const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;
// /
// const supabase = createClient(supabaseUrl!, supabaseAnonKey!);

// export async function analyzeImage(imageUri: string, userId: string) {
//   try {
//     // First, upload the image to Supabase Storage
//     const base64Image = await FileSystem.readAsStringAsync(imageUri, {
//       encoding: FileSystem.EncodingType.Base64,
//     });

//     const fileName = `facial-analysis/${userId}/${Date.now()}.jpg`;
//     const { data: uploadData, error: uploadError } = await supabase
//       .storage
//       .from('images')
//       .upload(fileName, decode(base64Image), {
//         contentType: 'image/jpeg',
//         upsert: true
//       });

//     if (uploadError) {
//       throw new Error(`Upload failed: ${uploadError.message}`);
//     }

//     // Get the public URL of the uploaded image
//     const { data: { publicUrl } } = supabase
//       .storage
//       .from('images')
//       .getPublicUrl(fileName);

//     // Call the Edge Function
//     const response = await fetch(`${supabaseUrl}/functions/v1/analyze-face`, {
//       method: 'POST',
//       headers: {
//         'Authorization': `Bearer ${supabaseAnonKey}`,
//         'Content-Type': 'application/json',
//         'user-id': userId,
//       },
//       body: JSON.stringify({
//         image: publicUrl,
//       }),
//     });

//     if (!response.ok) {
//       throw new Error(`Analysis failed: ${response.statusText}`);
//     }

//     const data = await response.json();
//     return data.analysis;

//   } catch (error) {
//     console.error('Error in facial analysis:', error);
//     throw error;
//   }
// }

// // Helper function to decode base64
// function decode(base64: string): Uint8Array {
//   const binaryString = atob(base64);
//   const bytes = new Uint8Array(binaryString.length);
//   for (let i = 0; i < binaryString.length; i++) {
//     bytes[i] = binaryString.charCodeAt(i);
//   }
//   return bytes;
// } 