import {
  // APIGatewayProxyEvent,
  APIGatewayProxyResult
} from 'aws-lambda';
// import fetch from 'node-fetch';
// import { uploadFileToS3 } from '@monday-ihyphen-integration/s3-service';

export const handler = async (
  // event: APIGatewayProxyEvent
): Promise<APIGatewayProxyResult> => {
  return { statusCode: 200, body: 'Uploaded successfully' };
  // try {
  //   const body = JSON.parse(event.body || '{}');
  //   const fileUrl = body?.payload?.url; // adjust for Monday.com payload

  //   if (!fileUrl) {
  //     return { statusCode: 400, body: 'Missing file URL' };
  //   }

  //   const res = await fetch(fileUrl);

  //   if (!res.ok) {
  //     return { statusCode: res.status, body: `Failed to fetch file: ${res.statusText}` };
  //   }

  //   const arrayBuffer = await res.arrayBuffer();
  //   const buffer = Buffer.from(arrayBuffer);

  //   await uploadFileToS3(process.env.S3_BUCKET!, `uploads/${Date.now()}.pdf`, buffer);

  //   return { statusCode: 200, body: 'Uploaded successfully' };
  // } catch (error) {
  //   console.error(error);
  //   return { statusCode: 500, body: 'Upload failed' };
  // }
}
