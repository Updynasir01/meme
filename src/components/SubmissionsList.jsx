export default function SubmissionsList({ submissions, onSelectWinner }) {
  if (submissions.length === 0) {
    return (
      <div className="bg-white rounded-3xl shadow-xl p-8 max-w-4xl mx-auto text-center border-2 border-gray-200">
        <h2 className="text-3xl font-bungee text-black mb-4">Submissions</h2>
        <p className="text-gray-600 text-lg">Waiting for players to submit their memes...</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-3xl shadow-xl p-8 max-w-4xl mx-auto border-2 border-gray-200">
      <h2 className="text-3xl font-bungee text-black mb-8 text-center">
        Submissions ({submissions.length})
      </h2>
      
      <div className="grid grid-cols-3 gap-4">
        {submissions.map((submission) => (
          <div
            key={submission.id}
            className="relative aspect-square rounded-xl overflow-hidden border-2 border-gray-200 hover:border-gray-900 transition-all hover:shadow-xl"
          >
            <img
              src={submission.memeUrl}
              alt={`Submission from ${submission.playerName}`}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/300x300?text=Meme'
              }}
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gray-900 bg-opacity-80 text-white p-3 text-sm font-bold">
              {submission.playerName}
            </div>
            <button
              onClick={() => onSelectWinner(submission.id)}
              className="absolute top-2 right-2 bg-gray-900 hover:bg-gray-800 text-white font-bold py-2 px-4 rounded-xl transition-all shadow-lg hover:shadow-xl"
            >
              Pick Winner
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

