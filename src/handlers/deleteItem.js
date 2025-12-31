import { DeleteCommand } from '@aws-sdk/lib-dynamodb';
import { ddb } from '../utils/dynamoClient.js';

export const handler = async (event) => {
  const { itemId } = event.pathParameters;

  try {
    await ddb.send(
      new DeleteCommand({
        TableName: process.env.TABLE_NAME,
        Key: { itemId },
      })
    );

    return {
      statusCode: 200,
      body: JSON.stringify({ message: 'Item deleted' }),
    };
  } catch (error) {
    console.error('Delete failed:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: 'Failed to delete item' }),
    };
  }
};
