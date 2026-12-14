#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/82508aa9183ef397b3d6a94ca825635ed1495cebf0cc3b6021c3aac26aca5411/contract';
import startContract from '../../snapshots/82508aa9183ef397b3d6a94ca825635ed1495cebf0cc3b6021c3aac26aca5411/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/dcdd5649b304d684242beb7022b2d7cc45f4a9200a659af8b9c9316ca8d287f5/contract';
import endContract from '../../snapshots/dcdd5649b304d684242beb7022b2d7cc45f4a9200a659af8b9c9316ca8d287f5/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addUnique({
        schema: 'public',
        table: 'Product',
        constraint: 'Product_name_key',
        columns: ['name'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
