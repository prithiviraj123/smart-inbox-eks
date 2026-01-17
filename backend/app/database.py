import boto3
import os
from decimal import Decimal

dynamodb = boto3.resource('dynamodb', region_name='us-east-1')
table_name = os.getenv('DYNAMODB_TABLE', 'smart-inbox-messages')
table = dynamodb.Table(table_name)

def save_message(message_data: dict):
    # Convert float to Decimal for DynamoDB
    if 'confidence' in message_data:
        message_data['confidence'] = Decimal(str(message_data['confidence']))
    table.put_item(Item=message_data)

def get_recent_messages(limit: int = 20):
    response = table.scan(Limit=limit)
    items = response.get('Items', [])
    # Convert Decimal back to float for JSON serialization
    for item in items:
        if 'confidence' in item:
            item['confidence'] = float(item['confidence'])
    return sorted(items, key=lambda x: x.get('timestamp', ''), reverse=True)
