import { RequestContent, type RequestProps } from "../request-content"

export default function EditPage(props: RequestProps) {
  return <RequestContent {...props} edit />
}
