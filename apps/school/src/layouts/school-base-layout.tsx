import { usePageAnalytics } from '@/hooks/use-page-analytics';
import { BaseLayout } from '@core/ui'

const SchoolBaseLayout = () => {

    usePageAnalytics();

    return <BaseLayout />
}

export default SchoolBaseLayout