from qdrant_client import QdrantClient

qdrant_client = QdrantClient(
    url="https://fa0238b1-01c5-4785-9a37-63a89fadfcbb.eu-west-2-0.aws.cloud.qdrant.io:6333", 
    api_key="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhY2Nlc3MiOiJtIn0.zqdhz3vuisRZhYYapHYgF-YPPttJrroFq7JY-L7JBms",
)

print(qdrant_client.get_collections())