import {
  WithdrawalPublicInputs,
  serializeContractVerifierInputs,
  CONTRACT_VERIFIER_INPUT_SCHEMA,
  fieldToHex,
} from '../src/public_inputs';

describe('Contract verifier schema parity', () => {
  it('derives correct reduced payload from full public inputs', () => {
    const full: WithdrawalPublicInputs = {
      pool_id: fieldToHex(1n),
      root: fieldToHex(2n),
      nullifier_hash: fieldToHex(3n),
      recipient: fieldToHex(4n),
      amount: fieldToHex(5n),
      relayer: fieldToHex(6n),
      fee: fieldToHex(7n),
      denomination: fieldToHex(8n),
    };

    const serialized = serializeContractVerifierInputs(full);

    // Expected order defined by CONTRACT_VERIFIER_INPUT_SCHEMA
    const expectedFields = CONTRACT_VERIFIER_INPUT_SCHEMA.map((k) => (full as any)[k]);

    expect(serialized.fields).toEqual(expectedFields);
    // Ensure byte length matches 6 fields * 32 bytes each = 192 bytes
    expect(serialized.bytes.length).toBe(6 * 32);
  });
});