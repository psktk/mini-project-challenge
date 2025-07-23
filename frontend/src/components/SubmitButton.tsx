export default function SubmitButton({ loading }: { loading: boolean }) {
  return (
    <button
      type="submit"
      disabled={loading}
      className={`w-full rounded-md px-4 py-3 font-medium transition-colors ${
        loading
          ? 'cursor-not-allowed bg-gray-400'
          : 'bg-blue-600 hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2'
      } text-white`}
    >
      {loading ? 'Submitting Application...' : 'Submit Application'}
    </button>
  )
}
