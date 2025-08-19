import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Product {
  @PrimaryGeneratedColumn('uuid')
  product_id: string;

  @Column({ unique: true })
  barcode: string;

  @Column()
  name: string;

  @Column({ nullable: true })
  description: string;

  @Column()
  category: string;

  @Column({ nullable: true })
  status: string;

  @Column({ type: 'decimal', nullable: true })
  retail_price: number;

  @Column({ type: 'decimal', nullable: true })
  wholesale_price: number;

  @Column({ nullable: true })
  currency: string;

  @Column({ default: 0 })
  current_stock: number;

  @Column({ type: 'float', nullable: true })
  weight_kg: number;

  @Column({ nullable: true })
  dimensions: string;

  @Column({ nullable: true })
  last_updated: string;

  @Column({ nullable: true })
  sku: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_date: Date;

  toJSON() {
    return {
      product_id: this.product_id,
      sku: this.sku,
      name: this.name,
      description: this.description,
      category: this.category,
      status: this.status,
      retail_price: this.retail_price,
      wholesale_price: this.wholesale_price,
      currency: this.currency,
      current_stock: this.current_stock,
      weight_kg: this.weight_kg,
      dimensions: this.dimensions,
      last_updated: this.last_updated,
      created_date: this.created_date,
    };
  }

  isInStock(): boolean {
    return (this.current_stock ?? 0) > 0;
  }

}
