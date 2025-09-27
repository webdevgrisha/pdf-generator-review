import { JSONSchemaType } from 'ajv';

interface Address {
    streetName: string;
    houseNum: string;
    room?: string | null;
    index: string;
    city: string;
    country: string;
}

const addressSchema: JSONSchemaType<Address> = {
    $id: 'urn:sch:address',
    type: 'object',
    additionalProperties: false,
    required: ['streetName', 'houseNum', 'index', 'city', 'country'],
    properties: {
        streetName: { type: 'string', minLength: 1 },
        houseNum: { type: 'string', minLength: 1 },
        room: { type: 'string', nullable: true },
        index: { type: 'string', minLength: 1 },
        city: { type: 'string', minLength: 1 },
        country: { type: 'string', minLength: 1 },
    },
};

export type { Address };
export { addressSchema };
