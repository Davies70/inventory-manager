import { ScanCommand } from '@aws-sdk/lib-dynamodb';
import { ddb } from '../utils/dynamoClient.js';

export const handler = async (event) => {
  try {
    const limit = event.queryStringParameters?.limit
      ? Number(event.queryStringParameters.limit)
      : 10;

    const lastKey = event.queryStringParameters?.lastKey
      ? JSON.parse(decodeURIComponent(event.queryStringParameters.lastKey))
      : undefined;

    const result = await ddb.send(
      new ScanCommand({
        TableName: process.env.TABLE_NAME,
        Limit: limit,
        ExclusiveStartKey: lastKey,
      })
    );

    return {
      statusCode: 200,
      body: JSON.stringify({
        items: result.Items,
        nextKey: result.LastEvaluatedKey
          ? encodeURIComponent(JSON.stringify(result.LastEvaluatedKey))
          : null,
      }),
    };
  } catch (error) {
    console.error('Scan failed:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: 'Failed to get items' }),
    };
  }
};
