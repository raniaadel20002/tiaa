Transfer


POST
/api/Transfer/match


Parameters
Try it out
Name	Description
Accept-Language
string
(header)
Default value : en

en
currency
string
(query)
Default value : USD

USD
Request body

application/json
Example Value
Schema
{
  "fromLocationId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  "toLocationId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  "adults": 0,
  "children": 0,
  "tripType": 1
}
Responses
Code	Description	Links
200	
OK

Media type

text/plain
Controls Accept header.
Example Value
Schema
{
  "success": true,
  "message": "string",
  "data": {
    "vehicleTypeTransferId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "vehicleName": "string",
    "fromPerson": 0,
    "toPerson": 0,
    "totalPersons": 0,
    "fromId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "fromLocation": "string",
    "toId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "toLocation": "string",
    "tripType": "string",
    "outboundPrice": 0,
    "returnPrice": 0,
    "currency": "string"
  }
}
No links
400	
Bad Request

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
401	
Unauthorized

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
404	
Not Found

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links

POST
/api/Transfer/preview


Parameters
Try it out
Name	Description
Accept-Language
string
(header)
Default value : en

en
currency
string
(query)
Default value : USD

USD
Request body

application/json
Example Value
Schema
{
  "fromLocationId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  "toLocationId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  "adults": 0,
  "children": 0,
  "tripType": 1,
  "additionalHours": 0
}
Responses
Code	Description	Links
200	
OK

Media type

text/plain
Controls Accept header.
Example Value
Schema
{
  "success": true,
  "message": "string",
  "data": {
    "vehicleTypeTransferId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "vehicleName": "string",
    "fromPerson": 0,
    "toPerson": 0,
    "totalPersons": 0,
    "tripType": "string",
    "pricing": {
      "outboundPrice": 0,
      "returnPrice": 0,
      "combinedPrice": 0,
      "discountPercentage": 0,
      "discountAmount": 0,
      "additionalHours": 0,
      "additionalHoursCost": 0,
      "finalPrice": 0,
      "currency": "string"
    }
  }
}
No links
400	
Bad Request

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
401	
Unauthorized

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
404	
Not Found

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}