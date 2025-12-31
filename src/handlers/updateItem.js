import { UpdateCommand } from '@aws-sdk/lib-dynamodb';
import { ddb } from '../utils/dynamoClient.js';

export const handler = async (event) => {
  const { itemId } = event.pathParameters;
  const body = JSON.parse(event.body);

  try {
    const result = await ddb.send(
      new UpdateCommand({
        TableName: process.env.TABLE_NAME,
        Key: { itemId },
        UpdateExpression: 'set #name = :name, quantity = :quantity',
        ExpressionAttributeNames: {
          '#name': 'name',
        },
        ExpressionAttributeValues: {
          ':name': body.name,
          ':quantity': body.quantity,
        },
        ReturnValues: 'ALL_NEW',
      })
    );

    return {
      statusCode: 200,
      body: JSON.stringify(result.Attributes),
    };
  } catch (error) {
    console.error('Update failed:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: 'Failed to update item' }),
    };
  }
};
