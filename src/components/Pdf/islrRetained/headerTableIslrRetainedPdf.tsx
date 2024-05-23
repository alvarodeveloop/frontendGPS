import { Text, View } from '@react-pdf/renderer'
import { IHeaderTableIslrRetainedPdf } from './types/IslrRetainedPdf.dto'

// Create Document Component
const HeaderTableIslrRetainedPdf: React.FC<IHeaderTableIslrRetainedPdf> = ({
  styles,
}) => (
  <>
    <View style={styles.trHeader}>
      <View style={styles.cellTable}>
        <Text style={[styles.textCellTable]}>Fecha Fatura</Text>
      </View>
      <View style={styles.cellTable}>
        <Text style={styles.textCellTable}>Nro Factura</Text>
      </View>
      <View style={styles.cellTable}>
        <Text style={styles.textCellTable}>Nro Control Factura</Text>
      </View>
      <View style={styles.cellTable}>
        <Text style={styles.textCellTable}>COD</Text>
      </View>
      <View style={styles.cellTable}>
        <Text style={styles.textCellTable}>CONCEPTO</Text>
      </View>
      <View style={styles.cellTable}>
        <Text style={styles.textCellTable}>TOTAL COMPRA INCLUYENDO IVA</Text>
      </View>
      <View style={styles.cellTable}>
        <View>
          <Text style={styles.textCellTable}>BASE</Text>
        </View>
        <View>
          <Text style={styles.textCellTable}>IMPONIBLE</Text>
        </View>
      </View>
      <View style={styles.cellTable}>
        <Text style={styles.textCellTable}>TARIFA%</Text>
      </View>
      <View style={styles.cellTable}>
        <Text style={styles.textCellTable}>IMPUESTO ISLR RETENIDO</Text>
      </View>
      <View style={styles.cellTable}>
        <Text style={styles.textCellTable}>SUSTRAENDO</Text>
      </View>
      <View style={styles.cellTable}>
        <Text style={styles.textCellTable}>IMPUESTO ISLR RETENIDO TOTAL</Text>
      </View>
    </View>
  </>
)

export default HeaderTableIslrRetainedPdf
