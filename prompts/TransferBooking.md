TransferBooking


POST
/api/TransferBooking/create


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
  "tripDate": "2026-12-13T14:23:12.847Z",
  "tripTime": "string",
  "customerName": "string",
  "countryTransferId": 0,
  "email": "string",
  "communicationMethod": 0,
  "phoneNumber": "string",
  "luggageCount": 0,
  "notes": "string"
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
    "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "fromLocationId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "fromLocationName": "string",
    "toLocationId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "toLocationName": "string",
    "adults": 0,
    "children": 0,
    "totalPersons": 0,
    "tripType": "string",
    "tripDate": "2026-12-13T14:23:12.848Z",
    "tripTime": "string",
    "customerName": "string",
    "countryTransferId": 0,
    "countryTransferName": "string",
    "email": "string",
    "communicationMethod": 0,
    "phoneNumber": "string",
    "luggageCount": 0,
    "notes": "string",
    "vehicleTypeTransferId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "vehicleName": "string",
    "vehicleFromPerson": 0,
    "vehicleToPerson": 0,
    "pricing": {
      "outboundPriceUsd": 0,
      "returnPriceUsd": 0,
      "combinedPriceUsd": 0,
      "discountPercentage": 0,
      "discountAmountUsd": 0,
      "additionalHoursRateUsd": 0,
      "additionalHours": 0,
      "additionalHoursCostUsd": 0,
      "basePriceUsd": 0,
      "finalPriceUsd": 0,
      "currency": "string",
      "exchangeRate": 0,
      "finalPriceConverted": 0
    },
    "status": "string",
    "isCompleted": true,
    "completedAt": "2026-12-13T14:23:12.849Z",
    "createdAt": "2026-12-13T14:23:12.849Z",
    "updatedAt": "2026-12-13T14:23:12.849Z"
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
/api/TransferBooking/{bookingId}/complete


Parameters
Try it out
Name	Description
bookingId *
string($uuid)
(path)
bookingId
Accept-Language
string
(header)
Default value : en

en
Request body

application/json
Example Value
Schema
{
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
    "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "fromLocationId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "fromLocationName": "string",
    "toLocationId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "toLocationName": "string",
    "adults": 0,
    "children": 0,
    "totalPersons": 0,
    "tripType": "string",
    "tripDate": "2026-12-13T14:23:12.866Z",
    "tripTime": "string",
    "customerName": "string",
    "countryTransferId": 0,
    "countryTransferName": "string",
    "email": "string",
    "communicationMethod": 0,
    "phoneNumber": "string",
    "luggageCount": 0,
    "notes": "string",
    "vehicleTypeTransferId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "vehicleName": "string",
    "vehicleFromPerson": 0,
    "vehicleToPerson": 0,
    "pricing": {
      "outboundPriceUsd": 0,
      "returnPriceUsd": 0,
      "combinedPriceUsd": 0,
      "discountPercentage": 0,
      "discountAmountUsd": 0,
      "additionalHoursRateUsd": 0,
      "additionalHours": 0,
      "additionalHoursCostUsd": 0,
      "basePriceUsd": 0,
      "finalPriceUsd": 0,
      "currency": "string",
      "exchangeRate": 0,
      "finalPriceConverted": 0
    },
    "status": "string",
    "isCompleted": true,
    "completedAt": "2026-12-13T14:23:12.867Z",
    "createdAt": "2026-12-13T14:23:12.867Z",
    "updatedAt": "2026-12-13T14:23:12.867Z"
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

GET
/api/TransferBooking/{id}


Parameters
Try it out
Name	Description
id *
string($uuid)
(path)
id
Accept-Language
string
(header)
Default value : en

en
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
    "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "fromLocationId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "fromLocationName": "string",
    "toLocationId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "toLocationName": "string",
    "adults": 0,
    "children": 0,
    "totalPersons": 0,
    "tripType": "string",
    "tripDate": "2026-12-13T14:23:12.884Z",
    "tripTime": "string",
    "customerName": "string",
    "countryTransferId": 0,
    "countryTransferName": "string",
    "email": "string",
    "communicationMethod": 0,
    "phoneNumber": "string",
    "luggageCount": 0,
    "notes": "string",
    "vehicleTypeTransferId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "vehicleName": "string",
    "vehicleFromPerson": 0,
    "vehicleToPerson": 0,
    "pricing": {
      "outboundPriceUsd": 0,
      "returnPriceUsd": 0,
      "combinedPriceUsd": 0,
      "discountPercentage": 0,
      "discountAmountUsd": 0,
      "additionalHoursRateUsd": 0,
      "additionalHours": 0,
      "additionalHoursCostUsd": 0,
      "basePriceUsd": 0,
      "finalPriceUsd": 0,
      "currency": "string",
      "exchangeRate": 0,
      "finalPriceConverted": 0
    },
    "status": "string",
    "isCompleted": true,
    "completedAt": "2026-12-13T14:23:12.884Z",
    "createdAt": "2026-12-13T14:23:12.884Z",
    "updatedAt": "2026-12-13T14:23:12.884Z"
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

GET
/api/TransferBooking


Parameters
Try it out
Name	Description
pageNumber
integer($int32)
(query)
Default value : 1

1
pageSize
integer($int32)
(query)
Default value : 10

10
Accept-Language
string
(header)
Default value : en

en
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
  "data": [
    {
      "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "fromLocationId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "fromLocationName": "string",
      "toLocationId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "toLocationName": "string",
      "adults": 0,
      "children": 0,
      "totalPersons": 0,
      "tripType": "string",
      "tripDate": "2026-12-13T14:23:12.895Z",
      "tripTime": "string",
      "customerName": "string",
      "countryTransferId": 0,
      "countryTransferName": "string",
      "email": "string",
      "communicationMethod": 0,
      "phoneNumber": "string",
      "luggageCount": 0,
      "notes": "string",
      "vehicleTypeTransferId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "vehicleName": "string",
      "vehicleFromPerson": 0,
      "vehicleToPerson": 0,
      "pricing": {
        "outboundPriceUsd": 0,
        "returnPriceUsd": 0,
        "combinedPriceUsd": 0,
        "discountPercentage": 0,
        "discountAmountUsd": 0,
        "additionalHoursRateUsd": 0,
        "additionalHours": 0,
        "additionalHoursCostUsd": 0,
        "basePriceUsd": 0,
        "finalPriceUsd": 0,
        "currency": "string",
        "exchangeRate": 0,
        "finalPriceConverted": 0
      },
      "status": "string",
      "isCompleted": true,
      "completedAt": "2026-12-13T14:23:12.895Z",
      "createdAt": "2026-12-13T14:23:12.895Z",
      "updatedAt": "2026-12-13T14:23:12.895Z"
    }
  ]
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

GET
/api/TransferBooking/status/{status}


Parameters
Try it out
Name	Description
status *
integer($int32)
(path)
Available values : 0, 1, 2, 3


0
pageNumber
integer($int32)
(query)
Default value : 1

1
pageSize
integer($int32)
(query)
Default value : 10

10
Accept-Language
string
(header)
Default value : en

en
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
  "data": [
    {
      "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "fromLocationId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "fromLocationName": "string",
      "toLocationId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "toLocationName": "string",
      "adults": 0,
      "children": 0,
      "totalPersons": 0,
      "tripType": "string",
      "tripDate": "2026-12-13T14:23:12.912Z",
      "tripTime": "string",
      "customerName": "string",
      "countryTransferId": 0,
      "countryTransferName": "string",
      "email": "string",
      "communicationMethod": 0,
      "phoneNumber": "string",
      "luggageCount": 0,
      "notes": "string",
      "vehicleTypeTransferId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "vehicleName": "string",
      "vehicleFromPerson": 0,
      "vehicleToPerson": 0,
      "pricing": {
        "outboundPriceUsd": 0,
        "returnPriceUsd": 0,
        "combinedPriceUsd": 0,
        "discountPercentage": 0,
        "discountAmountUsd": 0,
        "additionalHoursRateUsd": 0,
        "additionalHours": 0,
        "additionalHoursCostUsd": 0,
        "basePriceUsd": 0,
        "finalPriceUsd": 0,
        "currency": "string",
        "exchangeRate": 0,
        "finalPriceConverted": 0
      },
      "status": "string",
      "isCompleted": true,
      "completedAt": "2026-12-13T14:23:12.912Z",
      "createdAt": "2026-12-13T14:23:12.912Z",
      "updatedAt": "2026-12-13T14:23:12.912Z"
    }
  ]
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

GET
/api/TransferBooking/customer/{email}


Parameters
Try it out
Name	Description
email *
string
(path)
email
pageNumber
integer($int32)
(query)
Default value : 1

1
pageSize
integer($int32)
(query)
Default value : 10

10
Accept-Language
string
(header)
Default value : en

en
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
  "data": [
    {
      "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "fromLocationId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "fromLocationName": "string",
      "toLocationId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "toLocationName": "string",
      "adults": 0,
      "children": 0,
      "totalPersons": 0,
      "tripType": "string",
      "tripDate": "2026-12-13T14:23:12.923Z",
      "tripTime": "string",
      "customerName": "string",
      "countryTransferId": 0,
      "countryTransferName": "string",
      "email": "string",
      "communicationMethod": 0,
      "phoneNumber": "string",
      "luggageCount": 0,
      "notes": "string",
      "vehicleTypeTransferId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "vehicleName": "string",
      "vehicleFromPerson": 0,
      "vehicleToPerson": 0,
      "pricing": {
        "outboundPriceUsd": 0,
        "returnPriceUsd": 0,
        "combinedPriceUsd": 0,
        "discountPercentage": 0,
        "discountAmountUsd": 0,
        "additionalHoursRateUsd": 0,
        "additionalHours": 0,
        "additionalHoursCostUsd": 0,
        "basePriceUsd": 0,
        "finalPriceUsd": 0,
        "currency": "string",
        "exchangeRate": 0,
        "finalPriceConverted": 0
      },
      "status": "string",
      "isCompleted": true,
      "completedAt": "2026-12-13T14:23:12.923Z",
      "createdAt": "2026-12-13T14:23:12.923Z",
      "updatedAt": "2026-12-13T14:23:12.923Z"
    }
  ]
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

PATCH
/api/TransferBooking/status


Parameters
Try it out
No parameters

Request body

application/json
Example Value
Schema
{
  "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  "status": 0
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
    "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "fromLocationId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "fromLocationName": "string",
    "toLocationId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "toLocationName": "string",
    "adults": 0,
    "children": 0,
    "totalPersons": 0,
    "tripType": "string",
    "tripDate": "2026-12-13T14:23:12.935Z",
    "tripTime": "string",
    "customerName": "string",
    "countryTransferId": 0,
    "countryTransferName": "string",
    "email": "string",
    "communicationMethod": 0,
    "phoneNumber": "string",
    "luggageCount": 0,
    "notes": "string",
    "vehicleTypeTransferId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
    "vehicleName": "string",
    "vehicleFromPerson": 0,
    "vehicleToPerson": 0,
    "pricing": {
      "outboundPriceUsd": 0,
      "returnPriceUsd": 0,
      "combinedPriceUsd": 0,
      "discountPercentage": 0,
      "discountAmountUsd": 0,
      "additionalHoursRateUsd": 0,
      "additionalHours": 0,
      "additionalHoursCostUsd": 0,
      "basePriceUsd": 0,
      "finalPriceUsd": 0,
      "currency": "string",
      "exchangeRate": 0,
      "finalPriceConverted": 0
    },
    "status": "string",
    "isCompleted": true,
    "completedAt": "2026-12-13T14:23:12.936Z",
    "createdAt": "2026-12-13T14:23:12.936Z",
    "updatedAt": "2026-12-13T14:23:12.936Z"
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