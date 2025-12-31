// testDDB.js
import { ddb } from "./src/utils/dynamoClient.js";
import { ScanCommand } from "@aws-sdk/lib-dynamodb";

const test = async () => {
  const data = await ddb.send(
    new ScanCommand({ TableName: "InventoryItems" })
  );
  console.log(data);
};

test();
