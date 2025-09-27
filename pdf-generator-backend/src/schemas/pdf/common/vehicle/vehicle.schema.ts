import { JSONSchemaType } from 'ajv';

interface Vehicle {
    vinNum: string;
    lotNum: string;
    carInfo: string;
}

const vehicleSchema: JSONSchemaType<Vehicle> = {
    $id: 'urn:sch:vehicle',
    type: 'object',
    additionalProperties: false,
    required: ['vinNum', 'lotNum', 'carInfo'],
    properties: {
        vinNum: {
            type: 'string',
            minLength: 5,
            maxLength: 17,
            pattern: '^[A-Za-z0-9]+$',
        },
        lotNum: {
            type: 'string',
            minLength: 8,
            maxLength: 8,
            pattern: '^[1-9][0-9]{7}$',
        },
        carInfo: { type: 'string', minLength: 1 },
    },
};

export type { Vehicle };

export { vehicleSchema };
