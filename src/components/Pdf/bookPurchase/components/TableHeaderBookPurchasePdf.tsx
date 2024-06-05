import { Text, View } from '@react-pdf/renderer'
import { ITableHeaderBookPurchasePdf } from '../types/BookPurchasePdf.types'

// Create Document Component
const TableHeaderBookPurchasePdf: React.FC<ITableHeaderBookPurchasePdf> = ({
  styles,
}) => (
  <>
    <View style={styles.trHeader}>
      <View style={styles.cellTable}>
        <Text style={[styles.textCellTable]}>Nro°</Text>
      </View>
      <View style={styles.cellTable}>
        <Text style={styles.textCellTable}>Fecha Factura</Text>
      </View>
      <View style={styles.cellTable}>
        <Text style={styles.textCellTable}>Nro Rif</Text>
      </View>
      <View style={styles.cellTable}>
        <Text style={styles.textCellTable}>Razon Social</Text>
      </View>
      <View style={styles.cellTable}>
        <Text style={styles.textCellTable}>Nro Factura</Text>
      </View>
      <View style={styles.cellTable}>
        <Text style={styles.textCellTable}>Nro Control</Text>
      </View>
      <View style={styles.cellTable}>
        <Text style={styles.textCellTable}>ND</Text>
      </View>
      <View style={styles.cellTable}>
        <Text style={styles.textCellTable}>NC</Text>
      </View>
      <View style={styles.cellTable}>
        <Text style={styles.textCellTable}>Tipo Transaccion</Text>
      </View>
      <View style={styles.cellTable}>
        <View>
          <Text style={styles.textCellTable}>Nro Fact</Text>
        </View>
        <View>
          <Text style={styles.textCellTable}>Afectada</Text>
        </View>
      </View>
      <View style={styles.cellTable}>
        <Text style={styles.textCellTable}>Total Compras Incluyendo Iva</Text>
      </View>
      <View style={styles.cellTable}>
        <Text style={styles.textCellTable}>
          Compras sin derecho a Credito Iva
        </Text>
      </View>
      <View style={styles.cellTable}>
        <Text style={styles.textCellTable}>Base</Text>
      </View>
      <View style={styles.cellTable}>
        <Text style={styles.textCellTable}>Alicuota%</Text>
      </View>
      <View style={styles.cellTable}>
        <Text style={styles.textCellTable}>Alicuota%</Text>
      </View>
      <View style={styles.cellTable}>
        <Text style={styles.textCellTable}>Impuesto IVA</Text>
      </View>
      <View style={styles.cellTable}>
        <Text style={styles.textCellTable}>IVA Retenido</Text>
      </View>
      <View style={styles.cellTable}>
        <Text style={styles.textCellTable}>Comprobante</Text>
      </View>
      <View style={styles.cellTable}>
        <Text style={styles.textCellTable}>IGTF</Text>
      </View>
    </View>
  </>
)

export default TableHeaderBookPurchasePdf
