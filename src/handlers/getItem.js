import { GetCommand } from "@aws-sdk/lib-dynamodb";
import { ddb } from "../utils/dynamoClient.js";

export const handler = async (event) => {
  const { itemId } = event.pathParameters;

  try {
    const result = await ddb.send(
      new GetCommand({
        TableName: process.env.TABLE_NAME,
        Key: { itemId },
      })
    );

    return {
      statusCode: 200,
      body: JSON.stringify(result.Item),
    };
  } catch (error) {
    console.error("Get failed:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: "Failed to get item" }),
    };
  }
};
