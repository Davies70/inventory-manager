import { PutCommand } from '@aws-sdk/lib-dynamodb';
import { v4 as uuid } from 'uuid';
import { ddb } from '../utils/dynamoClient.js';

export const handler = async (event) => {
  console.log('Incoming event:', event);

  if (!event.body) {
    return {
      statusCode: 400,
      body: JSON.stringify({ message: 'Request body is required' }),
    };
  }

  const body = JSON.parse(event.body);

  if (!body.name || body.quantity === undefined) {
    return {
      statusCode: 400,
      body: JSON.stringify({ message: 'name and quantity are required' }),
    };
  }

  if (!body.name || typeof body.name !== 'string') {
    return {
      statusCode: 400,
      body: JSON.stringify({ message: 'Invalid or missing name' }),
    };
  }

  if (typeof body.quantity !== 'number' || body.quantity < 0) {
    return {
      statusCode: 400,
      body: JSON.stringify({ message: 'Quantity must be a positive number' }),
    };
  }

  const item = {
    itemId: uuid(),
    name: body.name,
    quantity: Number(body.quantity),
    createdAt: new Date().toISOString(),
  };

  await ddb.send(
    new PutCommand({
      TableName: process.env.TABLE_NAME,
      Item: item,
    })
  );

  return {
    statusCode: 201,
    body: JSON.stringify(item),
  };
};
